# 逐坐标验证域运算，再用共轭计算逆元
`imp.complex-field` · 推出 · strong 边 · 根 `../`

`def.complex` 复数 ℂ + `thm.real-ordered-field` ℝ 是完备有序域 + `thm.nth-root` n 次方根 → `prop.complex-field` 复数域与模的乘法性

加法逐坐标进行，因此给出交换群，零元是 $(0,0)$。乘法公式关于每一对坐标分别线性，故满足两条分配律。交换两因子不改变乘积，$(1,0)$ 为单位元，且 $(0,1)^2=(-1,0)$。对三因子 $(a,b),(c,d),(e,f)$，两种括号下逐项展开都得到
$$(ace-bde-adf-bcf,\ acf-bdf+ade+bce),$$
所以乘法结合。又 $(a,0)+(c,0)=(a+c,0)$、$(a,0)(c,0)=(ac,0)$，且 $(1,0)$ 是单位元，所以 $a\mapsto(a,0)$ 是单射域同态。由 $(a,0)+(0,b)=(a,b)$ 及 $(b,0)i=(0,b)$，把 $(a,b)$ 写成 $a+bi$ 与域运算相容。

> 续见 proofs/imp.complex-field.2.md
