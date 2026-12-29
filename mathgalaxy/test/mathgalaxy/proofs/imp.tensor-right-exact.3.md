# 构造平衡映射作商的逆
`imp.tensor-right-exact` · 推出 · strong 边 · 根 `../`

`prop.balanced-tensor-universal` 平衡映射的万有性质 + `prop.tensor-bifunctor` 张量积的双函子性与逐变量加法性 + `def.exact-sequence` 一般正合列 + `def.flat-module` 平坦模 → `prop.tensor-right-exact` 张量函子右正合

**等价条件。** 右端两处正合已证，所以函子正合 $\iff$ 它保单射，即 (i) $\iff$ (ii)。(iii) 中左 $R$-模 $N$ 平坦指 $(-) \otimes_{R} N$ 正合（右模平坦定义的左右对调，等价地 $N$ 作为 $R^{\mathrm{op}}$ 上的右模平坦），即 (i)。$\blacksquare$

> 张量函子作为左伴随总是右正合。平坦性要求它还保持单射，从而正合。
