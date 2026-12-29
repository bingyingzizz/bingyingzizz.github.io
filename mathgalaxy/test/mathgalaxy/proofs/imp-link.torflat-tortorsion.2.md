# 用局部化识别张量映射的核
`imp-link.torflat-tortorsion` · 推出 · strong 边 · 根 `../`

`def.flat-module` 平坦模 + `thm.module-localization-exact` 局部化是正合的 + `prop.tor-flat-vanishing` 平坦与挠积消失 + `prop.tor-balanced` 挠积的双边算法 + `prop.module-localization-tensor` 模局部化与标量扩张 + `prop.module-localization-universal` 模局部化的良定义与泛性质 → `thm.tor-torsion` 挠积给出挠元

对 $0\to R\to K\to K/R\to0$ 用 `prop.tor-balanced` 的挠积长正合列及零次公式。由 `prop.tor-flat-vanishing`，平坦模 $K$ 的正次挠积消失，得到
$$0=\operatorname{Tor}_1^R(K,M)\longrightarrow\operatorname{Tor}_1^R(K/R,M)\longrightarrow M\longrightarrow S^{-1}M.$$
末箭头为 $m\mapsto m/1$。由模局部化的零判据，核恰为被某个非零标量消去的元素组成的挠子模。取 $R=\mathbb Z$ 即得阿贝尔群情形。
