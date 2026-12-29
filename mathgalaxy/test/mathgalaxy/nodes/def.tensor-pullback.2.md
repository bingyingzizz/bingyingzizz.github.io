# 张量场的拉回　`def.tensor-pullback`　·　续页（第 2 页）
[在星图里打开](../#n=def.tensor-pullback)　·　第 1 页 [nodes/def.tensor-pullback.md](./def.tensor-pullback.md)

## 陈述（续）
设 $F:N\to M$ 是无边光滑流形之间的光滑映射，$T$ 是 $M$ 上的光滑 $(r,s)$ 型张量场。若 $r>0$，还要求 $F$ 是局部微分同胚。对 $p\in N$，取 $\alpha^i\in T_p^*N$、$v_j\in T_pN$，定义**拉回**
$$(F^*T)_p(\alpha^1,\ldots,\alpha^r;v_1,\ldots,v_s)=T_{F(p)}\bigl(\alpha^1\circ(\mathrm dF_p)^{-1},\ldots,\alpha^r\circ(\mathrm dF_p)^{-1};\mathrm dF_pv_1,\ldots,\mathrm dF_pv_s\bigr).$$
当 $r=0$ 时没有余向量槽，公式中不出现逆映射，因而对任意光滑映射都适用。没有槽时就是函数的复合。

> 续见 [nodes/def.tensor-pullback.3.md](./def.tensor-pullback.3.md)
