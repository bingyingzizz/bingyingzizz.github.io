# 把环境闭集写成零点集，再在子空间中比较两个函数
`imp.pn-cn` · 推出 · strong 边 · 根 `../`

`def.perfectly-normal-space` 完美正规空间 + `prop.perfectly-normal-zero` 完美正规空间的零点集判据 + `def.subspace-topology` 子空间拓扑 → `def.completely-normal-space` 完全正规空间

设 $X$ 完美正规，$H \subseteq X$ 任意。单点集在 $X$ 中闭，故在 $H$ 中也闭。只需再分离 $H$ 中不交的相对闭集 $A,B$。

由子空间拓扑，存在 $X$ 中的闭集 $F, G$ 使 $A = F \cap H$、$B = G \cap H$。由 `prop.perfectly-normal-zero`，存在连续函数 $f, g : X \to [0, 1]$ 使 $F = f^{-1}(0)$、$G = g^{-1}(0)$。令
$$U=\{x\in H:f(x)<g(x)\},\qquad V=\{x\in H:g(x)<f(x)\}.$$
$g-f$ 限制到 $H$ 上连续，故 $U,V$ 是 $H$ 中的不交开集。若 $x\in A$，则 $f(x)=0$。又 $A\cap B=\emptyset$，故 $x\notin G$，从而 $g(x)>0$，即 $x\in U$。同理 $B\subseteq V$。

> 续见 proofs/imp.pn-cn.2.md
