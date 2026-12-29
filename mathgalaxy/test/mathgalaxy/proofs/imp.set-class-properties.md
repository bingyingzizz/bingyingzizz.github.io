# 取补把交化为并，重复一项把二元并化为可数并
`imp.set-class-properties` · 推出 · strong 边 · 根 `../`

`def.set-ring` 集合环与集合代数 + `def.sigma-ring` σ-环 + `def.sigma-algebra` σ-代数 + `prop.de-morgan-sets` 集合的 De Morgan 律 → `prop.set-class-properties` σ-代数的封闭性与判据

**(1)** 设 $\mathfrak{A}$ 是集合代数。它含 $X$ 且对差封闭，故对取补封闭。由二元并归纳，它对有限并封闭。于是对 $n\ge1$ 有 $A_1\cap\cdots\cap A_n=X\setminus\bigcup_i(X\setminus A_i)\in\mathfrak{A}$。

设 $\mathfrak{A}$ 是 $\sigma$-代数，$A_1,A_2,\ldots\in\mathfrak{A}$，则 $\bigcap_nA_n=X\setminus\bigcup_n(X\setminus A_n)\in\mathfrak{A}$。

**(2)** $\sigma$-代数含 $X$，从而非空，且按定义对取补与可数并封闭。反之，设 $\mathfrak{A}$ 非空并对取补与可数并封闭。取 $A\in\mathfrak{A}$，则序列 $A, X\setminus A, X\setminus A,\ldots$ 之并为 $X$，故 $X\in\mathfrak{A}$。

> 续见 proofs/imp.set-class-properties.2.md
