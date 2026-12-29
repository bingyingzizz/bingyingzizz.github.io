# 交换局部化与联合保守性给出有限覆盖的同伦下降
`imp.adic-gluing` · 推出 · strong 边 · 根 `../`

`prop.adic-spectral` 离散 Huber 对的谱是谱空间 + `prop.adic-rational-forgetful` 有理局部化遗忘函子的全忠实性 + `prop.adic-localization-base-change` 有理开集的导出局部化与基变换 + `lem.adic-cover-conservative` 有限有理覆盖联合检测零对象 → `thm.adic-gluing` 导出范畴的粘合

**下降。** 对覆盖 $U=\bigcup_{i=1}^n U_i$，以非空指标子集按包含排序，记 $U_I=\bigcap_{i\in I}U_i$、$L_I=L_{U_I}$。有限覆盖的下降函子为
$$F:\mathcal C_U\longrightarrow\varprojlim_I\mathcal C_{U_I},\qquad M\longmapsto(L_I M)_I.$$
这里取无穷范畴极限，保留所有相容同伦。对相容族 $(M_I)$，将其经全忠实右伴随看作 $\mathcal C_U$ 中的图，箭头由局部化单位和 $L_JM_I\simeq M_J$（$I\subseteq J$）给出。令 $G((M_I))=\varprojlim_I M_I$。逐项伴随并取映射空

> 续见 proofs/imp.adic-gluing.5.md
