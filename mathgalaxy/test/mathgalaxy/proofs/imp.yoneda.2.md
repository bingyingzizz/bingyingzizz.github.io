# 由恒等态射的像构造互逆映射
`imp.yoneda` · 推出 · strong 边 · 根 `../`

`def.functor` 函子 + `def.natural-transformation` 自然变换 + `def.hom-functor` Hom 函子 → `lem.yoneda` 米田引理

对 $\beta:F\implies G$，有 $\Phi_{X,G}(\beta\alpha)=\beta_X(\Phi_{X,F}(\alpha))$。对 $k:X'\to X$，预复合给出 $h^k:h^X\implies h^{X'}$。取 $\gamma:h^{X'}\implies F$，则
$$\Phi_{X,F}(\gamma h^k)=\gamma_X(k)=F(k)(\gamma_{X'}(1_{X'}))=F(k)\Phi_{X',F}(\gamma).$$
这就验证了对两个变量的自然性。在反范畴应用上述论证，得到预层版本 $\operatorname{Nat}(h_X,T)\cong T(X)$，其中对象变量反变。
