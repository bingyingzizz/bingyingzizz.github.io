# 用 Sylow 子群比较素因子指数（依赖已知的 Lagrange 定理）
`imp.derived-lagrange-from-sylow` · 推出 · strong 边 · 根 `../`

`thm.fundamental-arithmetic` 算术基本定理 + `prop.sylow-existence` Sylow 子群的存在性 + `prop.sylow-containment` Sylow 子群的包含性与共轭性 → `thm.lagrange` Lagrange 定理

固定素数 $p$，写 $b=\operatorname{ord}_p(|H|)$、$a=\operatorname{ord}_p(|G|)$。由 Sylow 子群的存在性，$H$ 有 $p^b$ 阶子群 $Q$。它也是 $G$ 的 $p$ 子群，故由 Sylow 子群的包含性包含在 $G$ 的某个 $p^a$ 阶 Sylow 子群中。于是 $p^b\le p^a$，故 $b\le a$。由算术基本定理，逐素数比较得 $|H|\mid |G|$。

> 续见 proofs/imp.derived-lagrange-from-sylow.2.md
