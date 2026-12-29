# 由乘法及单位元构造互逆
`imp.q20-tensor-unit` · 推出 · strong 边 · 根 `../`

`prop.balanced-tensor-universal` 平衡映射的万有性质 + `prop.tensor-preserves-direct-sums` 张量积保持直和 → `prop.tensor-unit` 张量积的左右单位同构

**单位。** 乘法 $(r,n)\mapsto rn$ 平衡双加，诱导的同态以 $n\mapsto 1\otimes n$ 为逆，因为 $1n=n$ 且 $1\otimes rn=r\otimes n$。两映射与左 $R$-作用相容。右单位同构由 $(m,r)\mapsto mr$ 与 $m\mapsto m\otimes1$ 给出，同理由平衡关系可知互逆，且与右 $R$-作用相容。对两侧的正则模应用 `prop.tensor-preserves-direct-sums`，逐分量得到两个自由模公式。
