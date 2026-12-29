# 对各项组成的集合取极小元
`imp.membership-descent` · 推出 · strong 边 · 根 `../`

`ax.found` 正则公理 + `ax.repl` 替换公理模式 → `prop.membership-descent` 正则公理排除隶属下降链

**由正则公理排除下降链。** 设有这样的序列，即以自然数集为定义域的函数 $n\mapsto x_n$。由 `ax.repl`，它的值域 $A=\{x_n:n\in\mathbb N\}$ 是集合，而且非空。`ax.found` 给出某个 $x_n\in A$ 使 $x_n\cap A=\emptyset$。但 $x_{n+1}\in x_n$ 且 $x_{n+1}\in A$，矛盾。

**由正则公理排除有限循环。** 设 $x_0\ni x_1\ni\cdots\ni x_{n-1}\ni x_0$，其中 $n\ge1$。同理 $C=\{x_i:i<n\}$ 是非空集合。约定 $x_n=x_0$，则对每个 $i<n$ 都有 $x_{i+1}\in x_i\cap C$，所以 $C$ 中没有元素与 $C$ 不相交，违反 `ax.found`。
