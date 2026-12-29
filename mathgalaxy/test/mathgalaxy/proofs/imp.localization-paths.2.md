# 用添加形式逆的有限链验证局部化的泛性质
`imp.localization-paths` · 推出 · strong 边 · 根 `../`

`def.localization` 范畴的局部化 + `def.universe` Grothendieck 宇宙 + `prop.universe-closure` 小集合的封闭性 + `def.natural-transformation` 自然变换 → `prop.localization-paths` 小范畴的局部化存在

**函子的分解。** 拼接在等价类上良定义，结合律与单位律由有限链继承。原箭头送到单项链给出函子 $\gamma$，每个 $\gamma(w)$ 都有逆 $[w^*]$。给定反转 $W$ 的函子 $F$，把原箭头送到其像，把 $w^*$ 送到 $F(w)^{-1}$，再按链的顺序复合。三类关系在目标中都成立，故所得映射下降为函子。任何延拓都必须在原箭头和形式逆上如此取值，因而唯一。

> 续见 proofs/imp.localization-paths.3.md
