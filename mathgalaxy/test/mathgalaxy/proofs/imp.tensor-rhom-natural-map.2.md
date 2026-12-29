# 组合求值配对与复合配对
`imp.tensor-rhom-natural-map` · 推出 · strong 边 · 根 `../`

`prop.derived-abelian-sheaf-tensor-hom-adjunction` 阿贝尔层的导出张量与内 Hom 伴随 → `prop.tensor-rhom-natural-map` 张量与导出 Hom 的配对

利用导出张量的结合同构先组合前两个因子，再复合两次求值：
$$\operatorname{RHom}(M,P)\otimes^{\mathbf{L}}M\otimes^{\mathbf{L}}\operatorname{RHom}(P,N)\xrightarrow{\ \mathrm{ev}_1\otimes1\ }P\otimes^{\mathbf{L}}\operatorname{RHom}(P,N)\xrightarrow{\ \mathrm{ev}_2\ }N .$$

再用结合同构将后两个因子视为一个对象，取 $A=\operatorname{RHom}(M,P)$、$X=M\otimes^{\mathbf{L}}\operatorname{RHom}(P,N)$，伴随给出
$$M\otimes^{\mathbf{L}}\operatorname{RHom}(P,N)\longrightarrow\operatorname{RHom}\bigl(\operatorname{RHom}(M,P),N\bigr).$$
求值与伴随对各变量自然，故该映射自然。$\blacksquare$
