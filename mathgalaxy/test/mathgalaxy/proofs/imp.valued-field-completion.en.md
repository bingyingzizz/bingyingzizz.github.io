# imp.valued-field-completion · implication · draft translation

def.absolute-value + thm.metric-completion + prop.limit-arithmetic + def.field + def.nonarch-absolute-value ⇒ thm.valued-field-completion

Extending field operations to equivalence classes of Cauchy sequences by acting term by term on representatives

**Metric model.** Positive definiteness, multiplicativity, and the triangle inequality for the absolute value yield $|1|=|-1|=1$, so $d(x,y)=|x-y|$ is a metric. By the metric completion theorem, we may take $\widehat F$ to consist of equivalence classes of Cauchy sequences, with the embedding $i:F\to\widehat F$ given by constant sequences. Let zero be $i(0)$, and define

$$|[a_n]|_{\widehat F}=\widehat d([a_n],0)=\lim_{n\to\infty}|a_n|.$$

> continued in proofs/imp.valued-field-completion.en.2.md
