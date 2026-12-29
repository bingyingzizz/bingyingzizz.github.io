# imp.point-stalk-adjunction · implication · draft translation

**A left adjoint need not exist.** Take $X = \mathbb{R}$ and $x = 0$. Let $T_{n}$ be the sheaf represented by the open interval $(-1/n, 1/n)$. When $U$ lies in that interval, $T_{n}(U)$ is a singleton, and otherwise it is empty. Each stalk $(T_{n})_{0}$ is a singleton. But for $\prod_{n} T_{n}(U)$ to be nonempty we need $U \subseteq \bigcap_{n} (-1/n, 1/n) = \{0\}$, which forces $U = \emptyset$. Hence $\bigl(\prod_{n} T_{n}\bigr)_{0} = \emptyset$. The stalk functor fails to preserve countable products, so by `thm.right-adjoint-preserves-limits` it has no left adjoint.

[Chinese original](./imp.point-stalk-adjunction.md)
