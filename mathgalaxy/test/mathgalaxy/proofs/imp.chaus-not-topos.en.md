# imp.chaus-not-topos · implication · draft translation

def.chaus-pretopos + prop.topos-cartesian-closed + prop.chaus-limits + cor.heine-borel ⇒ ex.chaus-not-topos

A compact parameter space would force uniform equicontinuity of all self-maps at the endpoint

For the pretopos assertion see `def.chaus-pretopos`. By the Heine–Borel theorem the closed interval $I$ is compact Hausdorff. If $\mathbf{CHaus}$ were a topos, by `prop.topos-cartesian-closed` an exponential object $E=I^I$ would exist. Taking a singleton as parameter space, the universal property of the exponential object implies that every continuous self-map $f:I\to I$ has a parameter $e\in E$ such that $f(t)=\operatorname{ev}(e,t)$.

> continued in proofs/imp.chaus-not-topos.en.2.md
