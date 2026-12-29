# 经分式域乘数刻画同构
`imp.ideal-isomorphism-scalar` · 推出 · strong 边 · 根 `../`

`def.ideal` 理想 + `def.int-domain` 整环 + `def.module-hom` 模同态 + `prop.fraction-field-submodule-dual` 分式域子模的对偶 → `prop.ideal-isomorphism-scalar` 非零理想的同构判据

若 $I=cJ$，乘 $c$ 给出 $J\to I$ 的同构，逆为乘 $c^{-1}$。反之取同构 $f:J\to I$，复合 $I\hookrightarrow R$ 后由分式域子模对偶定理，存在 $c\in K$ 使 $f(y)=cy$。$J\ne0$ 且 $f$ 单射，故 $c\ne0$；满射性给出 $I=cJ$。
