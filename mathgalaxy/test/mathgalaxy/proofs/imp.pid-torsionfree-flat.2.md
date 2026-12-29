# 用理想判据归结为乘生成元的单射性
`imp.pid-torsionfree-flat` · 推出 · strong 边 · 根 `../`

`prop.flat-domain-torsionfree` 平坦模无挠 + `prop.flat-equivalences` 平坦的等价说法 + `prop.tensor-bifunctor` 张量积的双函子性与逐变量加法性 + `prop.tensor-unit` 张量积的左右单位同构 + `def.pid` 主理想整环 + `def.torsion-free-module` 无挠模 → `prop.pid-torsionfree-flat` 主理想整环上的平坦判据

设 $a\ne0$。环 $R$ 没有零因子，所以 $R\to(a)$、$c\mapsto ca$ 是模同构。将它与 $M$ 张量，并用 `prop.tensor-unit` 给出的单位同构 $R\otimes_R M\cong M$，得到同构
$$\theta:M\longrightarrow(a)\otimes_R M,\qquad m\longmapsto a\otimes m.$$
$\theta$ 与乘法映射的复合是 $m\mapsto am$。由 $M$ 无挠，这个复合是单射。因 $\theta$ 是同构，乘法映射 $(a)\otimes_R M\to M$ 也是单射。故 $M$ 平坦。

> 续见 proofs/imp.pid-torsionfree-flat.3.md
