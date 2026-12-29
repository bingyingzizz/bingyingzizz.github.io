# 对所有协变 Hom 函子检验无环性以判定内射性
`def-link.injacy-injective` · 推出 · strong 边 · 根 `../`

`def.right-derived-functor` 左/右导出函子 + `prop.injective-criterion` 内射对象的判据 + `def.f-acyclic` F-零调对象 + `prop.representable-preserves-limits` 可表函子保所有极限 + `prop.split-exact-biproduct` 分裂引理 → `prop.injective-iff-acyclic` 内射与零调的等价

内射对象 $I$ 的消解可取 $I[0]$，故任一左正合加法函子 $F$ 的正次导出 $R^nF(I)$ 均为零。这证明 (1) 推出 (2)；取 $F=\operatorname{Hom}(M,-)$ 得 (3)，因为由 `prop.representable-preserves-limits`，该函子保持有限极限，且阿贝尔范畴的加法性使各 Hom 具有阿贝尔群结构，局部小性保证它们为集合。反向，取内射消解 $0\to I\to J^0\xrightarrow{d}J^1\to\cdots$。令 $M=\operatorname{coker}(I\to J^0)$，分解 $d=jp$，其中 $p:J^0\twoheadrightarrow M$，$j:M\hookrightarrow J^1$。则 $j$ 是 

> 续见 proofs/def-link.injacy-injective.2.md
