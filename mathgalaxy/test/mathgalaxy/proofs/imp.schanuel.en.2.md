# imp.schanuel · implication · draft translation

- $\ker(X \to P_{1}) = \{\, (x, 0) : \pi(x) = 0 \,\} \cong K$;
- $\ker(X \to P) = \{\, (0, x_{1}) : \pi_{1}(x_{1}) = 0 \,\} \cong K_{1}$.

Thus we obtain two short exact sequences $0 \to K \to X \to P_{1} \to 0$ and $0 \to K_{1} \to X \to P \to 0$.

**The first sequence splits.** By `def.projective-object`, projectivity of $P_{1}$ means that every map from it can be lifted along a surjection. Lift the identity of $P_1$ along $X \to P_{1}$ to obtain a section; by `prop.split-exact-biproduct`, $X \cong P_{1}\oplus K$.

**The second sequence also splits** ($P$ is projective), so $X \cong P\oplus K_{1}$.

Comparing these gives $P_{1}\oplus K \cong P\oplus K_{1}$.

∎

[Chinese original](./imp.schanuel.md)
