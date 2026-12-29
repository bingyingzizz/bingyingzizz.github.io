# 单纯同调群　`def.simplicial-homology`　·　说明
根 `../`

一个闭链是否为边界，取决于复形里有哪些高一维的单形。例如三角形的有向边界在只有三条边和三个顶点的复形中给出非零的一维同调类。加入填满它的二维单形后，同一闭链就代表零。

对有限复形，各阶整数链群都是有限秩自由阿贝尔群，同调群是有限生成阿贝尔群。写成
$$H_p(K)\cong\mathbb Z^{\beta_p}\oplus T_p,$$
其中 $\beta_p$ 是第 $p$ 个 Betti 数，$T_p$ 是有限挠子群。由 `prop.abelian-group-rank-sum`，这个 Betti 数就是同调群的秩。改用实系数时看不到这部分挠元。

> 续见 notes/def.simplicial-homology.2.md
