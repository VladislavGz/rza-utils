const exampleData = `<?xml version="1.0" encoding="utf-8"?>
<RETOM-21>
  <Info Tester="Примеров Пример Примерович" Device="" Protection="" Substation="ПС 110 кВ Примерная" Organization="ООО Пример" DateTime="2025-01-01T12:00:00.0000000+03:00" DeviceNumber="1111" SoftwareVersion="2.2.12.0" />
  <TransCur CollectionCount="3" num_table="3" arrResources="txtTable1;txtTable2;txtTable3">
    <Collection__0 vwColor="#ffff00" vwLineWidth="2" vwLineStyle="solid">
      <Point_0 Amper="0" Volt="0" />
      <Point_1 Amper="0.1" Volt="110" />
      <Point_2 Amper="0.2" Volt="160" />
      <Point_3 Amper="0.3" Volt="200" />
      <Point_3 Amper="0.5" Volt="220" />
      <Point_5 Amper="1" Volt="230" />
      <Point_6 Amper="1.5" Volt="235" />
      <Point_7 Amper="2" Volt="237.5" />
      <Point_8 Amper="3" Volt="238" />
      <Point_9 Amper="4" Volt="238.2" />
      <Point_10 Amper="5" Volt="238.3" />
      <AddPoint_0 AmperAdd="" VoltAdd="" />
      <TableName_1 Value="TA1-A411" />
    </Collection__0>
    <Collection__1 vwColor="#00ff00" vwLineWidth="2" vwLineStyle="solid">
      <Point_0 Amper="0" Volt="0" />
      <Point_1 Amper="0.1" Volt="100" />
      <Point_2 Amper="0.2" Volt="150" />
      <Point_3 Amper="0.3" Volt="180" />
      <Point_3 Amper="0.5" Volt="200" />
      <Point_5 Amper="1" Volt="210" />
      <Point_6 Amper="1.5" Volt="215" />
      <Point_7 Amper="2" Volt="217.5" />
      <Point_8 Amper="3" Volt="218" />
      <Point_9 Amper="4" Volt="218.2" />
      <Point_10 Amper="5" Volt="218.3" />
      <AddPoint_0 AmperAdd="" VoltAdd="" />
      <TableName_1 Value="TA1-B411" />
    </Collection__1>
    <Collection__2 vwColor="#ff0000" vwLineWidth="2" vwLineStyle="solid">
      <Point_0 Amper="0" Volt="0" />
      <Point_1 Amper="0.1" Volt="90" />
      <Point_2 Amper="0.2" Volt="140" />
      <Point_3 Amper="0.3" Volt="160" />
      <Point_3 Amper="0.5" Volt="180" />
      <Point_5 Amper="1" Volt="190" />
      <Point_6 Amper="1.5" Volt="195" />
      <Point_7 Amper="2" Volt="197.5" />
      <Point_8 Amper="3" Volt="198" />
      <Point_9 Amper="4" Volt="198.2" />
      <Point_10 Amper="5" Volt="198.3" />
      <AddPoint_0 AmperAdd="" VoltAdd="" />
      <TableName_1 Value="TA1-C411" />
    </Collection__2>
  </TransCur>
</RETOM-21>`

export function getExampleVah(): File {
    return new File([exampleData], 'Example_VAH.r21_transI');
}