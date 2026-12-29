# 正合偶 $\implies$ 谱序列；两侧有界时收敛
`imp.exact-couple-spectral` · 推出 · strong 边 · 根 `../`

`def.exact-couple` 正合偶 + `def.spectral-sequence` 谱序列 + `prop.derived-couple-exact` 导出偶的正合性 → `thm.exact-couple-spectral` 正合偶给出谱序列

由 `prop.derived-couple-exact`，可逐次取导出偶。以下元素代表从任意测试对象出发的态射。取像中的原像时，沿到像的满态射拉回，所得投影仍满，故可在预合成满态射后选取原像。有限次选择可逐次复合。这足以验证子对象包含，因为商映射与测试态射的复合若在预合成满态射后为零，本身就为零。$i^0=\mathrm{id}$，故 $Z_1=E$、$B_1=0$，$E_1=E$。又 $B_r\subseteq B_{r+1}\subseteq Z_{r+1}\subseteq Z_r$（因 $B_{r+1}\subseteq\operatorname{im}j=\ker k$）。

> 续见 proofs/imp.exact-couple-spectral.2.md
