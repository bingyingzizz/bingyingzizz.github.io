# 用一次项系数构造平衡映射，检出乘法映射的核
`imp.torsionfree-not-flat` · 推出 · strong 边 · 根 `../`

`prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 + `prop.polynomial-over-domain` 整环上多项式的次数与单位 + `def.torsion-free-module` 无挠模 + `prop.flat-equivalences` 平坦的等价说法 + `prop.balanced-tensor-universal` 平衡映射的万有性质 → `ex.torsionfree-not-flat` 无挠但不平坦

对 $f\in I$，用 $\alpha(f),\beta(f)\in k$ 分别表示 $f$ 中 $x$ 与 $y$ 的一次项系数。$I$ 中多项式的常数项都是零，所以对任意 $h\in R$ 有
$$\alpha(hf)=h(0,0)\alpha(f),\qquad \beta(hf)=h(0,0)\beta(f).$$
令 $B(f,g)=\alpha(f)\beta(g)$，其中 $f,g\in I$。它对两个变量分别可加，并且
$$B(fh,g)=h(0,0)\alpha(f)\beta(g)=B(f,hg).$$
由 `prop.balanced-tensor-universal`，$B$ 诱导从张量积 $I\otimes_R I$ 到 $k$ 的群同态。这个群同态把 $t$ 送到


> 续见 proofs/imp.torsionfree-not-flat.3.md
