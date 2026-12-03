type SectionTitleProps = {
  title: string;
};

export default function SectionTitle({ title }: SectionTitleProps) {
  return (
    <div className="row mt-3 text-bg-secondary sectiontitle">
        <div className="col-2"></div>
        <div className="col">
            <h1 className="text-left">{title}</h1>
        </div>
        <div className="col-2"></div>
    </div>
  );
}
