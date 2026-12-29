# 对划分作公共细分，再用扇形估计密度的模
`imp.total-variation-basics` · 推出 · strong 边 · 根 `../`

`def.measure-total-variation` 测度的全变差 + `thm.jordan-decomposition` Jordan 分解定理 + `prop.integral-abs-ineq` 积分绝对值不等式 + `prop.integral-gives-ac` 积分给出绝对连续测度 + `prop.L1-vector-space` L¹ 是向量空间 + `def.integral-complex` 复函数的积分 + `def.integral-real` 扩充实值函数的积分 → `prop.total-variation-basics` 全变差的基本性质

再设 $\nu$ 为复测度。对绝对收敛的级数可逐项取实部与虚部，故这两部分都是只取有限值的符号测度。对每块分别用 $|z|\le|\operatorname{Re}z|+|\operatorname{Im}z|$，再求和取上确界，得到
$$|\nu|(E)\le|\operatorname{Re}\nu|(E)+|\operatorname{Im}\nu|(E)<\infty.$$
还需证明可数可加性。设 $E=\bigsqcup_n A_n$。对它的任一可测划分 $(E_j)$，按 $A_n$ 细分。由复测度的可数可加性及三角不等式，再将非负项换序（两种求和次序都给出有限矩形部分和的上确界）

> 续见 proofs/imp.total-variation-basics.3.md
