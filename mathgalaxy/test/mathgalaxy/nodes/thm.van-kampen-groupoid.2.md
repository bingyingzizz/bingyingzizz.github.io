# 群胚版 van Kampen 定理　`thm.van-kampen-groupoid`　·　续页（第 2 页）
[在星图里打开](../#n=thm.van-kampen-groupoid)　·　第 1 页 [nodes/thm.van-kampen-groupoid.md](./thm.van-kampen-groupoid.md)

## 陈述（续）
设 $X=U\cup V$，$U,V\subseteq X$ 是开集，$W=U\cap V$。记包含映射为 $i:W\hookrightarrow U$、$j:W\hookrightarrow V$、$u:U\hookrightarrow X$、$v:V\hookrightarrow X$。则

$$\Pi_1(u)\circ\Pi_1(i)=\Pi_1(v)\circ\Pi_1(j),$$

且 $\Pi_1(X)$ 连同 $\Pi_1(u),\Pi_1(v)$ 是 $\Pi_1(i),\Pi_1(j)$ 的推出，这里的范畴以群胚为对象，以函子为态射。具体地，对任意群胚 $\mathcal H$，若函子 $A:\Pi_1(U)\to\mathcal H$ 和 $B:\Pi_1(V)\to\mathcal H$ 满足 $A\circ\Pi_1(i)=B\circ\Pi_1(j)$，则存在唯一函子 $F:\Pi_1(X)\to\mathcal H$ 使

$$F\circ\Pi_1(u)=A,\qquad F\circ\Pi_1(v)=B.$$

这里不要求 $X,U,V,W$ 道路连通，$W$ 也可以为空。

> 续见 [nodes/thm.van-kampen-groupoid.3.md](./thm.van-kampen-groupoid.3.md)
