# 交换局部化与联合保守性给出有限覆盖的同伦下降
`imp.adic-gluing` · 推出 · strong 边 · 根 `../`

`prop.adic-spectral` 离散 Huber 对的谱是谱空间 + `prop.adic-rational-forgetful` 有理局部化遗忘函子的全忠实性 + `prop.adic-localization-base-change` 有理开集的导出局部化与基变换 + `lem.adic-cover-conservative` 有限有理覆盖联合检测零对象 → `thm.adic-gluing` 导出范畴的粘合

局部取 $X=\operatorname{Spa}(A,A^+)$，由 `prop.adic-spectral` 有对有限交封闭的拟紧有理开基，故只需验证有限有理覆盖。记题中范畴为 $\mathcal C_U$。由 `prop.adic-rational-forgetful`，每个有理开浸入的遗忘函子全忠实，其左伴随 $L_U$ 是解析环的导出基变换。限制取这些左伴随。空有理开集对应零环对，其完备模导出范畴只有零对象，是无穷范畴的终对象，满足空覆盖的下降。

> 续见 proofs/imp.adic-gluing.2.md
