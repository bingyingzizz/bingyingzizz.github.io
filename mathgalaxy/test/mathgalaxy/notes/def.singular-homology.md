# 奇异同调群　`def.singular-homology`　·　说明
根 `../`

**和单纯同调的关系**：固定顶点全序，按递增次序排列各单形的顶点。$K$ 的每个 $p$-单纯形 $[v_{0}, \ldots, v_{p}]$ 都能看成一个奇异 $p$-单纯形（把 $\Delta^{p}$ 的顶点 $v_{i}$ 仿射地送到 $K$ 的 $v_{i}$），这给出子复形 $C_{*}(K) \subseteq S_{*}(|K|)$。

`thm.simplicial-singular-comparison` 说明当 $K$ 有限时这个包含诱导**同构** $H_{p}(K) \cong H_{p}(|K|)$。

换句话说：奇异同调是「不选三角剖分的同调」，两者在有有限三角剖分的空间上给出同构的同调群。

允许所有连续单形，便可直接把每个单形与连续映射复合。奇异链群往往很大，例如零次就以空间的所有点为基。计算时常用空间对的长正合列、Mayer–Vietoris 正合列（`thm.mv-homology`）或有限剖分的同调比较。

> 续见 notes/def.singular-homology.2.md
