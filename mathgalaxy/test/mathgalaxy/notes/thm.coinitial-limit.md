# 共始函子不改变极限　`thm.coinitial-limit`　·　说明
根 `../`

例如逆向系统 $\cdots\to X_2\to X_1\to X_0$ 是以 $\mathbb N^{\mathrm{op}}$ 为指标的图。严格递增的指标列 $n_0<n_1<\cdots$ 给出共始函子 $\mathbb N^{\mathrm{op}}\to\mathbb N^{\mathrm{op}}$，所以 $\varprojlim_kX_{n_k}\cong\varprojlim_nX_n$。特别地，$\varprojlim_k\mathbb Z/p^{2k}\mathbb Z$ 也给出 $p$ 进整数。

连通性不能省去。设 $I$ 有三个对象，非恒等态射只有 $b\to a\leftarrow c$，$J$ 是由 $b,c$ 组成的离散范畴，$F$ 是含入。每个 $F\downarrow i$ 都非空，但 $F\downarrow a$ 不连通。取 $I$ 上恒为集合 $X$、箭头都为恒等映射的图，它的极限是 $X$，限制到 $J$ 后极限却是 $X\times X$。当 $X$ 有两个元素时，二者的元素个数不同。
