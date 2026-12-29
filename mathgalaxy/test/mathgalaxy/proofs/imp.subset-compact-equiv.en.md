# imp.subset-compact-equiv · implication · reviewed translation

prop.complete-subspace + prop.metric-subspace-topology + thm.metric-compact-equiv ⇒ prop.subset-compact-equiv

Replace completeness by closedness in the ambient space

By `prop.metric-subspace-topology`, $A$ is a compact subset of $X$ if and only if the metric space $(A,d|_A)$ is compact. Applying `thm.metric-compact-equiv` to the latter, compactness is equivalent to completeness and total boundedness. By `prop.complete-subspace`, a complete subspace is closed in the ambient space, which does not require $X$ to be complete. Conversely, when $X$ is complete, every closed subspace is complete. Under the stated hypotheses, completeness of $A$ can thus be replaced by closedness of $A$ in $X$, giving the conclusion.

[Chinese original](./imp.subset-compact-equiv.md)
