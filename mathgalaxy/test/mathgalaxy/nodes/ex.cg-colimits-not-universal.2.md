# 紧生成空间中拉回不保商的反例　`ex.cg-colimits-not-universal`　·　续页（第 2 页）
[在星图里打开](../#n=ex.cg-colimits-not-universal)　·　第 1 页 [nodes/ex.cg-colimits-not-universal.md](./ex.cg-colimits-not-universal.md)

## 陈述（续）
取两个二点链 $a_0<a_1$ 与 $b_1<b_2$ 的不交并 $X$，以及三点链 $Q=\{0<1<2\}$。在这些偏序集上，开集都是上集（含某点即含所有大于它的点）。定义 $q:X\to Q$ 为 $q(a_0)=0,q(a_1)=q(b_1)=1,q(b_2)=2$。
令 $B=\{0,2\}\subseteq Q$ 取子空间拓扑，沿含入 $B\hookrightarrow Q$ 拉回 $q$。则 $X,Q,B$ 均紧生成，$q$ 是商映射，但拉回映射
$$X\times_Q^{k}B\longrightarrow B$$
不是商映射，因而紧生成空间范畴的余极限并非都在任意基变换下保持。

> 续见 [nodes/ex.cg-colimits-not-universal.3.md](./ex.cg-colimits-not-universal.3.md)
