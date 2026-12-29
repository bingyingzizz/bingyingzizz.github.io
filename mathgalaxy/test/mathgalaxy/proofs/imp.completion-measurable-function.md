# 逐项修改简单函数逼近列，合并可数个例外零集
`imp.completion-measurable-function` · 推出 · strong 边 · 根 `../`

`thm.completion` 测度完备化定理 + `thm.simple-approximation` 简单函数逼近 + `prop.measurable-closure` 可测函数的封闭性 + `prop.measure-basic` 测度的基本性质 → `prop.completion-measurable-function` 完备化后可改在零集上

按简单函数逼近定理取 $\overline{\mathcal M}$ 可测简单函数 $\varphi_n\to f$ 逐点成立。扩充实值时，分别逼近正部与负部再作差，它们不会同时取正无穷。

写 $\varphi_n=\sum_k c_{nk}\mathbf1_{E_{nk}}$。由完备化的定义，每个 $E_{nk}$ 与某个 $A_{nk}\in\mathcal M$ 仅在某个 $\mathcal M$ 可测零集 $N_{nk}$ 内有差别。令 $N=\bigcup_{n,k}N_{nk}$，它仍是 $\mathcal M$ 可测零集。则 $\sum_k c_{nk}\mathbf1_{A_{nk}\setminus N}$ 在 $N$ 外等于 $\varphi_n$，在 $N$ 上等于零。逐点极限 $g$ 仍为 $\mathcal M$ 可测，并在 $N$ 外等于 $f$。
