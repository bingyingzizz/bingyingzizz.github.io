# 在复数覆盖上选根，再比较任意两个根
`imp.etale-root-torsor` · 推出 · strong 边 · 根 `../`

`prop.etale-sheaf-examples` 平展层的例子 + `prop.spec-contravariant` 仿射谱的反变性 + `def.sheaf-torsor` 层挠集 → `ex.etale-root-torsor` 平方根的层挠集

**层条件。** 两个方程分别由 $\mathbb R[t]/(t^2-1)$ 和 $\mathbb R[t]/(t^2+1)$ 的谱表示。到任一谱的态射把 $t$ 拉回为满足相应方程的正则函数。反过来，在 $U$ 的仿射开集上，把 $t$ 送到给定函数就确定了商环到该开集截面环的同态，由 `prop.spec-contravariant` 得到谱态射。这个构造唯一：点的像是所有在该点剩余域中取零的多项式类组成的素理想，局部分式的拉回则由分子、分母的像确定。因此这些态射在重叠部分的每个仿射开集上一致，能粘成唯一的态射。第一种代数通过在 $1,-1$ 处取值同构于 $\mathbb R\times\mathbb R$，逆映射把 $(a,b)$ 送到 $(a+b)/2+(a-b)t/2$。第二种就是 $\mathbb C$。两种商环都有基 $1,t$，而导数 $2t$ 在两

> 续见 proofs/imp.etale-root-torsor.2.md
