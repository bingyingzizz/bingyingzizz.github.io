# 由内射复形模型验证左 Kan 延拓的泛性质
`imp-link.kanadj-kanrf` · 推出 · strong 边 · 根 `../`

`def.kan-extension` Kan 延拓 + `thm.k-plus-injectives` 下有界内射复形与导出范畴 + `prop.hom-k-eq-hom-d` 以有界一侧的逐项内射或投射复形计算导出范畴的 Hom → `prop.derived-functor-kan-extension` 导出函子就是 Kan 延拓

$v:I_X\to I_Y$ 表示 $Q(s_Y)uQ(s_X)^{-1}$。将 $\theta$ 对 $v$ 的自然性两端分别用 $GQ(s_Y)^{-1}$ 与 $GQ(s_X)$ 变换，得到 $\delta_{QY}RF(u)=G(u)\delta_{QX}$。由 $\theta$ 对 $s_X$ 的自然性，$\delta_{QX}\xi_X=\theta_X$。反之在 $I_X$ 处 $\xi_{I_X}$ 为恒等，故必有 $\delta_{QI_X}=\theta_{I_X}$，再由 $\delta$ 对 $Q(s_X)$ 的自然性即唯一确定上述公式。这正是左 Kan 延拓。对偶地，使用上有界逐项投射替代$p_X:P_X\to X$，对自然变换 $\theta:GQ\to Q'F$ 取 $\delta_{QX}=\theta_{P_X}(GQ(p_X))^{-1}$，由从投射模型出发的 Hom 比较同构及同样的自然性和唯一性论证得右 Kan 延拓。
