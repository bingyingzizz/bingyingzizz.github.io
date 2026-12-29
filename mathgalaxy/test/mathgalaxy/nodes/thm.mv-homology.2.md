# Mayer–Vietoris（同调）　`thm.mv-homology`　·　续页（第 2 页）
[在星图里打开](../#n=thm.mv-homology)　·　第 1 页 [nodes/thm.mv-homology.md](./thm.mv-homology.md)

## 陈述（续）
设 $U,V\subseteq X$ 的内部覆盖 $X$，取整数系数奇异同调。记 $i,j$ 为交集到两者的包含映射。有长正合列
$$\cdots\to H_p(U\cap V)\xrightarrow{\Phi} H_p(U)\oplus H_p(V)\xrightarrow{\Psi} H_p(X)\xrightarrow{\delta}H_{p-1}(U\cap V)\to\cdots.$$
在零次处以 $H_0(U)\oplus H_0(V)\to H_0(X)\to 0$ 结束。
其中 $\Phi[z]=(i_*[z],-j_*[z])$，$\Psi([a],[b])=[a+b]$。对 $p\ge1$，把整体闭链换成同调的小闭链 $a+b$，其中 $a\in S_p(U)$、$b\in S_p(V)$，则 $\delta[a+b]=[\partial a]$。

若 $U\cap V\ne\emptyset$，将各项换成约化同调 $\widetilde H_p$ 也得到长正合列。

> 续见 [nodes/thm.mv-homology.3.md](./thm.mv-homology.3.md)
