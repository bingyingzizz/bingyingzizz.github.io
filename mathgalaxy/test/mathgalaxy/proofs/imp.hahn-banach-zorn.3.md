# Zorn 引理：把延拓推到整个空间
`imp.hahn-banach-zorn` · 推出 · strong 边 · 根 `../`

`lem.zorn` Zorn 引理 + `thm.real-ordered-field` ℝ 是完备有序域 + `def.norm` 范数 + `prop.operator-norm` 算子范数与最小有界常数 → `thm.hahn-banach` Hahn–Banach 定理

取 $p(x)=\|\varphi\|\,\|x\|$。由算子范数的最小常数性质，原泛函的绝对值受 $p$ 控制，且范数公理保证 $p$ 次线性。实情形将 $\varphi$ 延拓为 $\Phi$，对 $x,-x$ 应用控制即得绝对值界。复情形在实化空间上延拓 $\operatorname{Re}\varphi$ 得实线性 $\Psi$，令 $\Phi(x)=\Psi(x)-i\Psi(ix)$。则 $\Phi(ix)=i\Phi(x)$，结合实线性可知 $\Phi$ 复线性。因 $\operatorname{Re}\varphi(ix)=-\operatorname{Im}\varphi(x)$，它延拓 $\varphi$。取 $|\lambda|=1$ 使 $\lambda\Phi(x)=|\Phi(x)|$，则 $|\Phi(x)|=\Psi(\lambda x)\le p(\lambda x)=p(x)$。两种情形均得 $\|\Phi\|\le\|\varphi\|$，反向由限制得到。
