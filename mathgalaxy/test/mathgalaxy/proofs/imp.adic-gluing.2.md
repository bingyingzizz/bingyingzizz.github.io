# 交换局部化与联合保守性给出有限覆盖的同伦下降
`imp.adic-gluing` · 推出 · strong 边 · 根 `../`

`prop.adic-spectral` 离散 Huber 对的谱是谱空间 + `prop.adic-rational-forgetful` 有理局部化遗忘函子的全忠实性 + `prop.adic-localization-base-change` 有理开集的导出局部化与基变换 + `lem.adic-cover-conservative` 有限有理覆盖联合检测零对象 → `thm.adic-gluing` 导出范畴的粘合

**局部化的两个性质。** 由 `prop.adic-localization-base-change` 的基变换相容性，取 $h:V\hookrightarrow X$ 为有理开浸入，则 $h^{-1}U=U\cap V$。把全忠实遗忘函子省略，并用扩张标量的复合律，得到 $L_UL_V\simeq L_{U\cap V}\simeq L_VL_U$。因此 $\mathcal C_{U\cap V}=\mathcal C_U\cap\mathcal C_V$，两边都由被两个局部化固定的对象组成。再用 `lem.adic-cover-conservative`：若有理开集 $U_i$ 覆盖 $U$，则在 $\mathcal C_U$ 中被所有 $L_{U_i}$ 杀掉的对象为零

> 续见 proofs/imp.adic-gluing.3.md
