# 第一基本形式就是一个 Riemann 度量
`imp.tu-surface-riemannian` · 推出 · strong 边 · 根 `../`

`def.first-fundamental-form` 第一基本形式 + `def.riemannian-metric` Riemann 度量 + `def.manifold-immersion` 流形间的浸入与淹没 → `prop.surface-induced-metric` 浸入曲面的诱导度量

对 $p\in S$ 令 $g_{p}(v,w) := \langle\mathrm{d}r_{p}(v),\mathrm{d}r_{p}(w)\rangle$，$v,w\in T_{p}S$。三条公理逐个验证：

- **双线性**：内积双线性，$\mathrm{d}r_{p}$ 线性；
- **对称**：$\mathbb{R}^{3}$ 的内积对称；
- **正定**：$g_p(v,v)=\lVert\mathrm{d}r_p(v)\rVert^2\ge 0$，等号成立时 $\mathrm{d}r_{p}(v) = 0$，而 $\mathrm{d}r_{p}$ 单射（$r_{u}\times r_{v}\ne 0$ 保证 $r_{u},r_{v}$ 线性无关），故 $v = 0$。

> 续见 proofs/imp.tu-surface-riemannian.2.md
