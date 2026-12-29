# 幺半群的群化　`prop.monoid-group-completion`　·　续页（第 2 页）
[在星图里打开](../#n=prop.monoid-group-completion)　·　第 1 页 [nodes/prop.monoid-group-completion.md](./prop.monoid-group-completion.md)

## 陈述（续）
设 $U:\mathbf{Grp}\to\mathbf{Mon}$ 把群看作幺半群，在态射上保留底层映射。对每个幺半群 $M$，存在群 $G(M)$ 和幺半群同态 $\eta_M:M\to U(G(M))$，使得对任意群 $H$ 和幺半群同态 $f:M\to U(H)$，存在唯一的群同态 $\bar f:G(M)\to H$ 满足
$$U(\bar f)\circ\eta_M=f.$$
称 $G(M)$ 为 $M$ 的**群化**。对象上的这一指定唯一地延伸为函子 $G:\mathbf{Mon}\to\mathbf{Grp}$，使各 $\eta_M$ 组成自然变换，并且 $G$ 是 $U$ 的左伴随。因此 $\mathbf{Grp}$ 是 $\mathbf{Mon}$ 的反射子范畴。

> 续见 [nodes/prop.monoid-group-completion.3.md](./prop.monoid-group-completion.3.md)
