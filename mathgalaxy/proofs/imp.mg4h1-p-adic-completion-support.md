# p 进完备化的域结构及绝对值延拓
`imp.mg4h1-p-adic-completion-support` · 推出 · strong 边 · 根 `../`

`prop.p-adic-nonarch` p 进绝对值为非 Archimedes 绝对值 → `thm.p-adic-completion` p 进完备化的域结构及绝对值延拓

用有理数 Cauchy 序列模差趋零构造完备化。Cauchy 序列有界，故逐项加、乘产生 Cauchy 序列且与代表无关：例如 $|a_nb_n-a_mb_m|_p\le\max(|a_n|_p|b_n-b_m|_p,|b_m|_p|a_n-a_m|_p)$，同样估计比较不同代表。因 $\big||a|_p-|b|_p\big|\le|a-b|_p$，定义 $|[a_n]|_p=\lim_n|a_n|_p$ 良定，且为零当且仅当该类为零。逐项取极限给乘法性及强三角不等式。若类非零，延拓绝对值为 $L>0$，故最终 $|a_n|_p\ge L/2$ 且 $a_n\ne0$。于是 $|a_n^{-1}-a_m^{-1}|_p=|a_n-a_m|_p/(|a_n|_p|a_m|_p)\to0$，逐项逆元的尾序列给逆元（有限前缀任意填补）。域恒等式逐项继承；有界性估计与逆元公式亦给运算连续性。嵌入有理数为常值序列，稠密性使任何连续延拓唯一；完备性由度量完备化构造给出。 对完备性

> 续见 proofs/imp.mg4h1-p-adic-completion-support.2.md
