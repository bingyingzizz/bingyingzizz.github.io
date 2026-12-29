# 投影 $X\times[0,1]\to X$ 诱导上同调同构
`imp.homotopy-invariant-cohomology` · 推出 · strong 边 · 根 `../`

这个同构就是 $\pi^*$。`prop.cohomology-functoriality` 的拉回先取 $X$ 上的内射消解 $M\to I_X^\bullet$，再把 $\pi^{-1}I_X^\bullet$ 映到 $J^\bullet$。伴随态射 $I_X^\bullet\to\pi_*J^\bullet=K^\bullet$ 延拓 $M\cong\pi_*M\to K^\bullet$，取整体截面后得到同一映射。归纳完成。

**推论。** 记 $i_{t}(x) = (x, t)$。$\pi i_{t} = \mathrm{id}$ 且 $\pi^{*}$ 是同构，所以 $i_{0}^{*} = i_{1}^{*} = (\pi^{*})^{-1}$。若 $H : X \times I \to Y$ 是从 $f$ 到 $g$ 的同伦，则 $f^{*} = i_{0}^{*} H^{*} = i_{1}^{*} H^{*} = g^{*}$。若 $f : X \to Y$ 有同伦逆 $h$，则 $f^{*} h^{*} = (h f)^{*} = \mathrm{id}$、$h^{*} f^{*} = (f h)^{*} = \mathrm{id}$，故 $f^{*} : H^{n}(Y, M) \to H^{n}(X, M)$ 是同构。$\blacksquare$
