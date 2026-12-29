# 用紧生成化的伴随关系转置连续映射
`def-dep.cgexp-cc` · 等价 · strong 边 · 根 `../`

`prop.cg-cartesian-closed` 紧生成空间是笛卡尔闭的 → `cor.cg-exponential-adjoint` 紧生成空间的指数伴随

取紧生成空间 $X, Y, Z$。$k$ 是含入 $k\mathbf{Top} \hookrightarrow \mathbf{Top}$ 的右伴随，所以对紧生成的 $X$ 与任意空间 $W$ 有 $\operatorname{Hom}_{k\mathbf{Top}}(X, kW) = C(X, W)$。取 $W = C(Y,Z)$：$\operatorname{Hom}_{k\mathbf{Top}}(X, kC(Y,Z)) = C(X, C(Y,Z))$。又由 `prop.cg-limits-colimits`，$k(X\times Y)$ 是 $k\mathbf{Top}$ 里的积，$\operatorname{Hom}_{k\mathbf{Top}}(k(X\times Y), Z) = C(k(X\times Y), Z)$。笛卡尔闭（`prop.cg-cartesian-closed` 的 currying 形式）给出对 $X, Z$ 自然的双射 $C(k(X\times Y), Z) \cong C(X, C(Y,Z))$。合起来是自然双射 $\operatorname{Hom}(k(X\times Y), Z) \cong \operatorname{Hom}(X, kC(kY, Z))$（$Y$ 紧生成时 $kY = Y$），这就是 $k(-\times Y) \dashv kC(kY, -)$。（$kC(Y,Z)$ 与 

> 续见 proofs/def-dep.cgexp-cc.3.md
