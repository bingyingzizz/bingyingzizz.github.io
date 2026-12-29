# 比较有公共元素的等价类
`imp.quotient-partition` · 推出 · strong 边 · 根 `../`

`def.quotient-set` 商集与等价类 + `def.equivalence-relation` 等价关系 + `ax.ext` 外延公理 → `prop.quotient-partition` 等价类与划分

由 `def.equivalence-relation` 中的自反性，$a\in[a]$，故每类非空且各类覆盖 $A$。按 `def.quotient-set`，商集的每个元素形如 $[a]=q(a)$，故投影满。若 $a\sim b$，则由传递性，$x\sim a$ 推出 $x\sim b$。由对称性可交换 $a,b$，故两类元素相同，据外延公理相等。反之由 $a\in[a]=[b]$ 得 $a\sim b$。两类若共享元素 $x$，便都等于 $[x]$。

反过来，规定同一块中的元素等价。覆盖性给出自反性，对称性直接成立。若 $a,b$ 同块且 $b,c$ 同块，两块含 $b$ 因而相同，故 $a,c$ 同块。点 $a$ 的等价类就是含 $a$ 的那一块，而每块非空，所以各类正好是各块。由上面的等价判据，划分唯一确定这个关系。
