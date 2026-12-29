# 将和旋转到非负实轴上
`imp.complex-triangle` · 推出 · strong 边 · 根 `../`

`prop.complex-field` 复数域与模的乘法性 → `prop.complex-triangle` 模长的三角不等式

记 $S=\sum_k z_k$。若 $S=0$，右边非负，且等号要求每个模都为零，此时可取 $u=1$。若 $S\ne0$，令 $u=S/|S|$。由模的乘法性和共轭公式，$|u|=1$，$\bar u S=|S|$。于是
$$|S|=\sum_k\operatorname{Re}(\bar u z_k)\le\sum_k|\bar u z_k|=\sum_k|z_k|.$$
对 $w=a+bi$，$a\le\sqrt{a^2+b^2}$，等号恰在 $b=0$ 且 $a\ge0$ 时成立。上式每项的差非负，故总和取等当且仅当各 $\bar u z_k$ 都是非负实数。记它们为 $t_k$ 就有 $z_k=t_k u$。反之若有这种写法，则 $|S|=|\sum_k t_k u|=\sum_k t_k=\sum_k|z_k|$。
