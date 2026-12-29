# 向量丛同态　`def.vector-bundle-morphism`　·　说明
根 `../`

这里的同态覆盖 $M$ 上的恒等映射。更一般地，设 $f:M\to M'$ 是连续映射，$\pi':E'\to M'$ 是同一标量域上的拓扑向量丛。若连续映射 $u:E\to E'$ 满足 $\pi'\circ u=f\circ\pi$ 且逐纤维线性，就说 $u$ 覆盖 $f$。这样的 $u$ 与从 $E$ 到拉回丛 $f^*E'$ 的向量丛同态一一对应，$u$ 对应于
$$e\longmapsto(\pi(e),u(e)),$$
反过来把同态与第二投影 $f^*E'\to E'$ 复合即得 $u$，见 `def.pullback-bundle`。光滑情形中 $f$、$u$ 与同态都取光滑映射。

$u$ 作为总空间之间的映射须连续，逐纤维线性不能推出这一点。取平凡丛 $\mathbb R\times\mathbb R\to\mathbb R$ 和 $u(x,t)=(x,c(x)t)$。若 $c$ 在 $x<0$ 时取 $1$，在 $x\ge0$ 时取 $2$，则 $u$ 不连续。若 $c(x)=1+|x|$，则 $u$ 连续而不光滑。

判断向量丛同态是否为丛同构只需逐纤维检查，见 `prop.bundle-isomorphism-criterion`。
