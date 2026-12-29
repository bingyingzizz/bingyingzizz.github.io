# 相关向量场　`def.related-vector-fields`　·　说明
根 `../`

对一般的光滑映射，给定 $X$ 未必存在与它相关的 $Y$。例如取 $F:\mathbb R\to\mathbb R$，$F(x)=x^2$，$X=\partial_x$。在 $1$ 和 $-1$ 处，$X$ 被切映射送到 $T_1\mathbb R$ 中的 $2\partial_y$ 与 $-2\partial_y$，两者不同，所以没有合适的 $Y$。

相关条件直接规定的只是 $Y$ 在像 $F(N)$ 上的取值。$Y$ 连续，所以它在 $F(N)$ 的闭包上也随之确定。特别地，若 $F(N)$ 在 $M$ 中稠密，则与 $X$ 相关的 $Y$ 至多一个，此时 $F$ 不必是满射，例如含入 $\mathbb R\setminus\{0\}\to\mathbb R$。

像不稠密时，相关的 $Y$ 可以不唯一。取常值映射 $F:\mathbb R\to\mathbb R$，$F(x)=0$，以及 $X=0$。此时 $Y$ 与 $X$ 相关当且仅当 $Y_0=0$，所以零向量场与 $y\,\partial_y$ 都与 $X$ 相关。
