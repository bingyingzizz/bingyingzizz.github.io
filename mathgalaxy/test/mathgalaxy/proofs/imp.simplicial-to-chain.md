# 用面映射恒等式使交错和两两相消
`imp.simplicial-to-chain` · 推出 · strong 边 · 根 `../`

`def.simplicial` 单纯对象 + `def.cochain-complex` 上链复形 + `def.additive-category` 加法范畴 → `prop.simplicial-to-chain` 单纯对象给出链复形

当 $n=1$ 时，$d_0=0$ 已给出结论。设 $n\ge2$，由 `def.additive-category` 中复合的双线性展开
$$d_{n-1}d_{n} = \sum_{j=0}^{n-1}\sum_{i=0}^{n} (-1)^{i+j} d^{n-1}_{j} d^{n}_{i}.$$
设 $i\le j$。从 $0,\ldots,n$ 中先略去 $i$、再略去剩余序列的第 $j$ 个位置，与先略去 $j+1$、再略去第 $i$ 个位置，留下的保序单射相同。按 `def.simplicial`，单纯对象是反变函子，故 $d^{n-1}_{j} d^{n}_{i} = d^{n-1}_{i} d^{n}_{j+1}$。把指标集 $\{(i,j) : 0\le j\le n-1,\ 0\le i\le n\}$ 分成 $\{i\le j\}$ 与 $\{i>j\}$：$(i,j)\mapsto(j+1,i)$ 是前者到后者的双射（逆为 $(i',j')\mapsto(j',i'-1)$），且 $(i,j)$ 项 $(-1)^{i+j}d_{j}d_{i}$ 与 $(j+1,i)$ 项 $(-1)^{i+j+1}d_{i}d_{j+1}$ 是同一个态射乘相反的符号 —— 两两抵消 ✓。

> 续见 proofs/imp.simplicial-to-chain.2.md
