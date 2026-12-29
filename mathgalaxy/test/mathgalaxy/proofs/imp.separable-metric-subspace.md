# 在与子空间相交的球里选点
`imp.separable-metric-subspace` · 推出 · strong 边 · 根 `../`

`def.separable-space` 可分空间 + `def.metric-space` 距离空间 + `ax.choice` 选择公理 + `cor.archimedean-epsilon` Archimedes 的 ε 形式与取整 → `prop.separable-metric-subspace` 可分度量空间的子空间可分

取至多可数稠密集 $D\subseteq X$。对 $a\in D$ 和正整数 $n$，若 $B(a,1/n)\cap Y$ 非空，就从中选一点。按 $a$ 的编号与 $n$ 之和递增枚举，所选点至多可数。给定 $y\in Y$ 和 $\varepsilon>0$，取 $2/n<\varepsilon$，再取 $a\in D\cap B(y,1/n)$。因 $y\in B(a,1/n)$，该球有选点，由三角不等式它距 $y$ 小于 $2/n$。
