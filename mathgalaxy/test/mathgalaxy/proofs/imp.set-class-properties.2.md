# 取补把交化为并，重复一项把二元并化为可数并
`imp.set-class-properties` · 推出 · strong 边 · 根 `../`

`def.set-ring` 集合环与集合代数 + `def.sigma-ring` σ-环 + `def.sigma-algebra` σ-代数 + `prop.de-morgan-sets` 集合的 De Morgan 律 → `prop.set-class-properties` σ-代数的封闭性与判据

**(3)** 设 $\mathfrak{A}$ 是 $\sigma$-代数，$A,B\in\mathfrak{A}$。把 $B$ 重复无穷多次，得 $A\cup B=A\cup B\cup B\cup\cdots\in\mathfrak{A}$。再由取补得 $A\setminus B=X\setminus\bigl((X\setminus A)\cup B\bigr)\in\mathfrak{A}$。故 $\mathfrak{A}$ 是含 $X$ 的集合环，即集合代数。它又非空且对可数并封闭，所以是 $\sigma$-环。

反之，设 $\mathfrak{A}$ 是含 $X$ 的 $\sigma$-环。对 $A\in\mathfrak{A}$ 有 $X\setminus A\in\mathfrak{A}$，可数并的封闭性已在 $\sigma$-环的定义中，故 $\mathfrak{A}$ 是 $\sigma$-代数。$\blacksquare$
