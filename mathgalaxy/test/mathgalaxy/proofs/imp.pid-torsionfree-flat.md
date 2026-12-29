# 用理想判据归结为乘生成元的单射性
`imp.pid-torsionfree-flat` · 推出 · strong 边 · 根 `../`

`prop.flat-domain-torsionfree` 平坦模无挠 + `prop.flat-equivalences` 平坦的等价说法 + `prop.tensor-bifunctor` 张量积的双函子性与逐变量加法性 + `prop.tensor-unit` 张量积的左右单位同构 + `def.pid` 主理想整环 + `def.torsion-free-module` 无挠模 → `prop.pid-torsionfree-flat` 主理想整环上的平坦判据

**平坦推出无挠。** 主理想整环是整环，故由 `prop.flat-domain-torsionfree` 即得。

**无挠推出平坦。** 设 $M$ 无挠。由 `prop.flat-equivalences` 的理想判据，只需对每个理想 $I\subseteq R$ 证明乘法映射 $I\otimes_R M\to M$ 是单射。因为 $R$ 是主理想整环，可写 $I=(a)$。若 $a=0$，则 $I\otimes_R M=0$，结论成立。

> 续见 proofs/imp.pid-torsionfree-flat.2.md
