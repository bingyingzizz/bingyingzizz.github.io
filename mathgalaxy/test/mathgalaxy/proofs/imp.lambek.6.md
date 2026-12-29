# 由右正合与自由模坐标归纳证明有限生成右理想判据
`imp.lambek` · 推出 · strong 边 · 根 `../`

`prop.tensor-right-exact` 张量函子右正合 + `prop.tensor-bifunctor` 张量积的双函子性与逐变量加法性 + `prop.tensor-unit` 张量积的左右单位同构 + `def.tor` 挠积 + `def.flat-module` 平坦模 + `def.free-module` 自由模 + `thm.mod-enough-projectives` 足够多投射对象 → `thm.lambek` 只需有限生成理想

**一次挠积。** 按`def.tor`，在 $R\to R/I$ 前拼接 $I$ 的自由消解，得到 $R/I$ 的自由消解。张量后由右正合，次数一的项模二次边界就是 $T(I)$，于是 $\operatorname{Tor}_1^R(R/I,M)=\ker(T(I)\to T(R))$。

> 整环上只检验主理想相当于无挠。一般环中非零因子作用单射不足以通过主理想检验。例如 $R=\mathbb Z/4$、$M=R/(2)$ 时，非零因子都是单位，但 $(2)\otimes_R M\cong M$ 到 $M$ 的乘法映射为零。
