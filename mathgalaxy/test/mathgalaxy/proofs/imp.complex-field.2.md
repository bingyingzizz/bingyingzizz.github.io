# 逐坐标验证域运算，再用共轭计算逆元
`imp.complex-field` · 推出 · strong 边 · 根 `../`

`def.complex` 复数 ℂ + `thm.real-ordered-field` ℝ 是完备有序域 + `thm.nth-root` n 次方根 → `prop.complex-field` 复数域与模的乘法性

把两个因子的虚部分别取负，乘积实部不变而虚部变号，故共轭保乘法。直接相乘给出 $z\bar z=a^2+b^2$。若 $z\ne0$，至少一个平方严格为正，于是 $\bar z/(a^2+b^2)$ 是逆元。最后 $|zw|^2=zw\bar z\bar w=|z|^2|w|^2$。两边的非负平方根唯一，故 $|zw|=|z||w|$，因子为零时也成立。
