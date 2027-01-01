# 依次沿两支箭头拉回商映射
`imp.kernel-pair-quotient-mono` · 推出 · strong 边 · 根 `../`

`def.fibered-product` 纤维积 / 纤维余积 + `def.equalizer` 等化子 / 余等化子 + `def.mono` 单态射与满态射 → `lem.kernel-pair-quotient-mono` 核对商的单态射引理

设 $a,b:Z\to Q$ 满足 $ma=mb$。沿 $a$ 拉回 $q$，得到满态射 $e_1:Z_1\to Z$ 和 $a_1:Z_1\to X$，使 $qa_1=ae_1$。再沿 $be_1:Z_1\to Q$ 拉回 $q$，得到满态射 $e_2:V\to Z_1$ 和 $b_0:V\to X$，使 $qb_0=be_1e_2$。令 $e=e_1e_2$、$a_0=a_1e_2$，则 $e$ 是满态射，并且
$$qa_0=ae,\qquad qb_0=be.$$
于是 $fa_0=mqa_0=mae=mbe=mqb_0=fb_0$，所以 $(a_0,b_0)$ 经核对 $X\times_YX$ 分解。余等化子 $q$ 在核对的两个投影上相等，故 $qa_0=qb_0$，即 $ae=be$。消去满态射 $e$ 得 $a=b$。∎
