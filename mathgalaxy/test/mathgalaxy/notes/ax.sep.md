# 分离公理模式　`ax.sep`　·　说明
根 `../`

它是**公理模式**而不是单条公理。「对每个公式」是在讨论集合论语言的元语言中说的，不是该语言内的量词。每取一个公式 $\varphi$ 就得到一条公理，ZFC 因此有无穷多条公理。

参数可以取任何集合，包括 $A$ 本身。变元 $B$ 则不能在 $\varphi$ 中自由出现。若允许取 $\varphi$ 为 $x\notin B$，当 $A$ 有元素 $x$ 时，就会得到 $x\in B\leftrightarrow x\notin B$。

限制 $x \in A$ 也不能省去。假定 $\{ x : x \notin x \}$ 是集合就会引出 Russell 悖论，见 `prop.no-universal-set`。
