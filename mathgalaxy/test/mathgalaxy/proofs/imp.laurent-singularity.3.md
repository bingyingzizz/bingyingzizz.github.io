# Laurent 主部判别孤立奇点
`imp.laurent-singularity` · 推出 · strong 边 · 根 `../`

`thm.laurent` Laurent 展开定理 + `thm.riemann-removable` Riemann 可去奇点定理 + `prop.zero-isolated` 零点的孤立性与阶 + `thm.taylor-complex` 全纯函数的 Taylor 展开 + `thm.complex-power-series-derivative` 复幂级数的逐项求导 + `prop.complex-differentiable-continuous` 复可微蕴含连续 → `prop.laurent-singularity` Laurent 主部判别孤立奇点

连续性，其模在中心附近至少为 $|c_{-m}|/2$，所以 $|f|\to\infty$。此时 $(z-a)^m f(z)\to c_{-m}\ne0$。若正整数 $n$ 也使 $(z-a)^n f(z)$ 有非零有限极限，则 $(z-a)^{n-m}$ 在 $a$ 处有非零有限极限，只能 $n=m$，故极点的阶存在且唯一，等于 $m$。反过来，若 $f(z)=\psi(z)/(z-a)^m$ 且 $\psi(a)\ne0$，则 $(z-a)^m f(z)=\psi(z)\to\psi(a)\ne0$，阶同样为 $m$。其余情形恰好是本性奇点。
