# 不存在包含一切集合的集合　`prop.no-universal-set`　·　说明
根 `../`

若不加限制地承认 $\{x:x\notin x\}$ 是集合，记它为 $R$，便有 $R\in R\iff R\notin R$，这就是 Russell 悖论。`ax.sep` 只从已有的集合 $A$ 中选取元素，同一论证于是变成 $R\notin A$ 的证明。

这里不需要正则公理。若另外承认正则公理，则由 `thm.noself`，证明中取出的 $R=\{x\in A:x\notin x\}$ 就是 $A$ 本身。
