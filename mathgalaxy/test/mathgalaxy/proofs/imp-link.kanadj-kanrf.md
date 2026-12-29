# 由内射复形模型验证左 Kan 延拓的泛性质
`imp-link.kanadj-kanrf` · 推出 · strong 边 · 根 `../`

`def.kan-extension` Kan 延拓 + `thm.k-plus-injectives` 下有界内射复形与导出范畴 + `prop.hom-k-eq-hom-d` 以有界一侧的逐项内射或投射复形计算导出范畴的 Hom → `prop.derived-functor-kan-extension` 导出函子就是 Kan 延拓

记两个局部化为 $Q,Q'$。对每个 $X$ 取下有界逐项内射替代 $s_X:X\to I_X$，对已逐项内射的复形取恒等。由内射复形与导出范畴的等价，令 $RF(QX)=Q'F(I_X)$。由到下有界逐项内射复形的 Hom 比较同构，$u:QX\to QY$ 经替代同构共轭后有唯一的同伦类代表 $v:I_X\to I_Y$。令 $RF(u)=Q'F(v)$，唯一性保证保持恒等与复合。若 $u=Q(f)$，则 $vs_X=s_Y f$ 在同伦范畴中成立，因为两边局部化后相同且目标逐项内射。因此 $\xi_X=Q'F(s_X)$ 自然。
对任一导出范畴之间的函子 $G$，给定自然变换 $\theta:Q'F\to GQ$，定义
$$\delta_{QX}=(GQ(s_X))^{-1}\theta_{I_X}.$$
对 $u:QX\to QY$，在内射模型上用 

> 续见 proofs/imp-link.kanadj-kanrf.2.md
