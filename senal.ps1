param([int]$Minutos = 120)
# Mide solo el NIVEL de la salida de audio (no graba nada) y avisa a la pizarra en senal.js
Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
[Guid("C02216F6-8C67-4B5B-9D00-D008E73E0064"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
public interface IMeter { int GetPeakValue(out float peak); }
[Guid("D666063F-1587-4E43-81F1-B948E807363F"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
public interface IDevice { int Activate(ref Guid id, int ctx, IntPtr p, [MarshalAs(UnmanagedType.IUnknown)] out object o); }
[Guid("A95664D2-9614-4F35-A746-DE8DB63617E6"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
public interface IEnumerator { int EnumAudioEndpoints(int flow, int mask, out IntPtr col); int GetDefaultAudioEndpoint(int flow, int role, out IDevice dev); }
[ComImport, Guid("BCDE0395-E52F-467C-8E3D-C4579291692E")] public class DeviceEnumerator { }
public static class Audio {
  static IMeter m;
  public static float Peak() { if (m == null) m = Meter(); float v; Marshal.ThrowExceptionForHR(m.GetPeakValue(out v)); return v; }
  static IMeter Meter() {
    var e = (IEnumerator)(new DeviceEnumerator()); IDevice d; e.GetDefaultAudioEndpoint(0, 1, out d);
    var id = typeof(IMeter).GUID; object o; d.Activate(ref id, 23, IntPtr.Zero, out o); return (IMeter)o;
  }
}
'@
$archivo = Join-Path $PSScriptRoot 'senal.js'
$fin = (Get-Date).AddMinutes($Minutos)
$inicio = $null; $ultimo = Get-Date; $habla = $false
while ((Get-Date) -lt $fin) {
  $p = [Audio]::Peak(); $ahora = Get-Date
  if ($p -gt 0.01) { if (-not $inicio) { $inicio = $ahora }; $ultimo = $ahora }
  elseif (($ahora - $ultimo).TotalMilliseconds -gt 900) { $inicio = $null }
  # "habla" = sonido sostenido mas de 2 s (las frases cortas de relleno no cuentan)
  $nuevo = [bool]($inicio -and ($ahora - $inicio).TotalSeconds -gt 1.2)
  if ($nuevo -ne $habla) {
    $habla = $nuevo
    try { Set-Content -Path $archivo -Value "window.HABLA = $($habla.ToString().ToLower());" -Encoding utf8 } catch {}
  }
  Start-Sleep -Milliseconds 100
}
